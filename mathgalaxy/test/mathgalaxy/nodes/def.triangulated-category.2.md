# 三角范畴　`def.triangulated-category`　·　续页（第 2 页）
[在星图里打开](../#n=def.triangulated-category)　·　第 1 页 [nodes/def.triangulated-category.md](./def.triangulated-category.md)

## 陈述（续）
**三角范畴**由加法范畴 $\mathcal D$、一族满足 $[0]=1_{\mathcal D}$ 与 $[m]\circ[n]=[m+n]$ 的加法函子 $[n]:\mathcal D\to\mathcal D$，以及一族称为**导出三角**的三角组成（见 `def.triangle-in-shift-category`），并满足以下公理。

**TR1.** 同构于导出三角的三角是导出三角。对每个对象 $X$，$X\xrightarrow{1}X\to0\to X[1]$ 是导出三角。每个态射 $f:X\to Y$ 都可补成导出三角 $X\xrightarrow fY\to Z\to X[1]$。

**TR2.** $X\xrightarrow fY\xrightarrow gZ\xrightarrow hX[1]$ 是导出三角，当且仅当 $Y\xrightarrow gZ\xrightarrow hX[1]\xrightarrow{-f[1]}Y[1]$ 是导出三角。
**TR3.** 设 $(X,Y,Z,f,g,h)$ 与 $(X',Y',Z',f',g',h')$ 是导出三角，$a:X\to X'$、$b:Y\to Y'$ 满足 $bf=f'a$。则存在 $c:Z\to Z'$ 使 $(a,b,c)$ 是三角态射。

> 续见 [nodes/def.triangulated-category.3.md](./def.triangulated-category.3.md)
