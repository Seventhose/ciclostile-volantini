#!/usr/bin/env python3
"""Ridisegna un .idml leggendo SOLO il file (tracciati, colori, livelli, stili, storie, immagini incorporate): serve a verificare
l'esportazione senza InDesign. uso: idml2html.py <catalogo.js> <cartella font ttf> <uscita.html> file.idml…"""
import sys, zipfile, re, json, html, pathlib
from lxml import etree
cat = open(sys.argv[1]).read(); i = cat.index('{', cat.index('const CARATTERI')); CAR = json.loads(cat[i:cat.rindex('}') + 1]); ttf = pathlib.Path(sys.argv[2]).resolve()
VAR = {(v['tfam'], v['tstile']): v for f in CAR.values() for v in f['var'].values()}
F = ''.join('@font-face{font-family:"%s";src:url("file://%s/%s.ttf")}' % (v['ps'], ttf, v['ps']) for v in VAR.values() if (ttf / (v['ps'] + '.ttf')).exists())
out = ['<!doctype html><meta charset=utf-8><style>body{margin:0;background:#888}svg{display:block;margin:0 0 10px}div{white-space:pre-wrap;font-variant-ligatures:none}' + F + '</style>']; dim = []; nclip = 0
def num(s): return [float(x) for x in s.split()]
for f in sys.argv[4:]:
    z = zipfile.ZipFile(f); X = lambda p: etree.fromstring(z.read(p)); g = X('Resources/Graphic.xml'); COL = {'Swatch/None': 'none'}
    for c in g.iter('Color'): v = num(c.get('ColorValue')); COL[c.get('Self')] = '#%02x%02x%02x' % tuple(int(x) for x in v) if c.get('Space') == 'RGB' else '#000'
    ST = {s.get('Self'): s for s in X('Resources/Styles.xml').iter('ParagraphStyle')}; STO = {}
    for n in z.namelist():
        if n.startswith('Stories/'): s = X(n).find('Story'); STO[s.get('Self')] = s
    dm = X('designmap.xml'); LIV = [l.get('Self') for l in dm.iter('Layer')]; sp = X('Spreads/Spread_sp.xml').find('Spread'); pg = sp.find('Page'); _, _, H, W = num(pg.get('GeometricBounds')); tr = num(pg.get('ItemTransform')); per = {l: [] for l in LIV}
    def tracc(e):
        d = ''
        for s in e.find('Properties').find('PathGeometry').iter('GeometryPathType'):
            P = [(num(p.get('Anchor')), num(p.get('LeftDirection')), num(p.get('RightDirection'))) for p in s.iter('PathPointType')]; d += 'M%f %f' % tuple(P[0][0])
            for a, b in zip(P, P[1:] + ([P[0]] if s.get('PathOpen') == 'false' else [])): d += 'C%f %f %f %f %f %f' % (*a[2], *b[1], *b[0])
            if s.get('PathOpen') == 'false': d += 'Z'
        return d
    def disegna(e, liv=None):
        global nclip
        t = e.tag; m = 'matrix(%s)' % e.get('ItemTransform').replace(' ', ','); r = ''
        if t == 'Group': return '<g transform="%s">' % m + ''.join(disegna(k) for k in e if k.tag in ('Polygon', 'Rectangle', 'Oval', 'GraphicLine', 'Group')) + '</g>'
        d = tracc(e); st = COL[e.get('StrokeColor')]; r += '<g transform="%s"><path d="%s" fill="%s" stroke="%s" stroke-width="%s" stroke-linecap="%s" stroke-linejoin="%s"/>' % (m, d, COL[e.get('FillColor')], st, e.get('StrokeWeight'), 'round' if 'Round' in e.get('EndCap') else 'butt', 'round' if 'Round' in e.get('EndJoin') else 'miter')
        im = e.find('Image')
        if im is not None:
            nclip += 1; b = im.find('Properties').find('GraphicBounds'); r += '<clipPath id="q%d"><path d="%s"/></clipPath><g clip-path="url(#q%d)"><image transform="matrix(%s)" width="%s" height="%s" href="data:image/%s;base64,%s"/></g>' % (nclip, d, nclip, im.get('ItemTransform').replace(' ', ','), b.get('Right'), b.get('Bottom'), 'png' if 'PNG' in im.get('ImageTypeName') else 'jpeg', im.find('Properties').find('Contents').text)
        if t == 'TextFrame':
            P = [num(p.get('Anchor')) for p in e.iter('PathPointType')]; x0 = min(p[0] for p in P); y0 = min(p[1] for p in P); w = max(p[0] for p in P) - x0; pref = e.find('TextFramePreference'); fb = float(pref.get('MinimumFirstBaselineOffset')); y = y0; primo = 1; h = ''
            for pr in STO[e.get('ParentStory')].iter('ParagraphStyleRange'):
                s = ST[pr.get('AppliedParagraphStyle')]; q = s.find('Properties'); c = float(s.get('PointSize')); L = float(q.find('Leading').text); fam = q.find('AppliedFont').text; v = VAR[(fam, s.get('FontStyle'))]; k = v['upm']; A, D = v['asc'] / k, abs(v['desc']) / k
                if primo: y += fb - ((L - (A + D) * c) / 2 + A * c); primo = 0
                r1 = ''
                for ch in pr.iter('CharacterStyleRange'):
                    fa = ch.find('Properties/AppliedFont'); vv = VAR[(fa.text if fa is not None else fam, ch.get('FontStyle') or s.get('FontStyle'))]; apice = ch.get('Position') == 'Superscript'
                    r1 += '<span style="font-family:\'%s\';color:%s%s">%s</span>' % (vv['ps'], COL[ch.get('FillColor') or s.get('FillColor')], ';font-size:62%;position:relative;top:-.53em;line-height:0' if apice else '', ''.join(html.escape(x.text or '') for x in ch.iter('Content')))
                h += '<div style="font:%fpx/%fpx \'%s\';letter-spacing:%fpx;text-align:%s">%s</div>' % (c, L, v['ps'], float(s.get('Tracking')) / 1000 * c, {'LeftAlign': 'left', 'CenterAlign': 'center', 'RightAlign': 'right', 'LeftJustified': 'justify'}[s.get('Justification')], r1 or '&nbsp;')
            r += '<foreignObject x="%f" y="%f" width="%f" height="%f" style="overflow:visible">%s</foreignObject>' % (x0, y, w, H, h.replace('<div', '<div xmlns="http://www.w3.org/1999/xhtml"'))
        return r + '</g>'
    for e in sp:
        if e.get('ItemLayer') in per: per[e.get('ItemLayer')].append(disegna(e))
    out.append('<svg width="%f" height="%f" viewBox="%f %f %f %f">%s</svg>' % (W * 96 / 72, H * 96 / 72, tr[4], tr[5], W, H, ''.join(''.join(per[l]) for l in LIV))); dim.append([W * 96 / 72, H * 96 / 72])
open(sys.argv[3], 'w').write(''.join(out)); print(json.dumps(dim))
