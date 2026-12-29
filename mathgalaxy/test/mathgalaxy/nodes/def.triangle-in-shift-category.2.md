# 带平移范畴中的三角　`def.triangle-in-shift-category`　·　续页（第 2 页）
[在星图里打开](../#n=def.triangle-in-shift-category)　·　第 1 页 [nodes/def.triangle-in-shift-category.md](./def.triangle-in-shift-category.md)

## 陈述（续）
设 $\mathcal D$ 是加法范畴，并给定一族加法函子 $[n]:\mathcal D\to\mathcal D$（$n\in\mathbb Z$），满足 $[0]=1_{\mathcal D}$ 与 $[m]\circ[n]=[m+n]$。

$\mathcal D$ 中的**三角** $(X,Y,Z,f,g,h)$ 由三个对象与三个态射
$$X\xrightarrow{\ f\ }Y\xrightarrow{\ g\ }Z\xrightarrow{\ h\ }X[1]$$
组成。从 $(X,Y,Z,f,g,h)$ 到 $(X',Y',Z',f',g',h')$ 的**三角态射**是三个态射 $a:X\to X'$、$b:Y\to Y'$、$c:Z\to Z'$，满足
$$bf=f'a,\qquad cg=g'b,\qquad a[1]h=h'c.$$
$a,b,c$ 都可逆时称为**三角同构**。

若另外选定一族在三角同构下封闭的三角，就把其中的成员称为相对于这一选择的**导出三角**。

> 续见 [nodes/def.triangle-in-shift-category.3.md](./def.triangle-in-shift-category.3.md)
