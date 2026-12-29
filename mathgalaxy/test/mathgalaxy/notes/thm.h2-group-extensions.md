# 二维上同调分类群扩张　`thm.h2-group-extensions`　·　说明
根 `../`

分类固定阿贝尔核、商群与作用；比较同构在核和商上都诱导恒等映射。取集合截面通常需要选择公理。这里的中心扩张（见 `def.central-extension`）指核位于中心，并不表示中间群交换。例如整数 Heisenberg 群取三元整数 $(x,y,z)$，乘法为 $(x,y,z)(x',y',z')=(x+x',y+y',z+z'+xy')$；投影到 $(x,y)$ 给出以 $\mathbb Z$ 为核、以 $\mathbb Z^2$ 为商的中心扩张（这里的扭转项 $xy'$ 是双加性的二次上圈），而 $(1,0,0),(0,1,0)$ 不交换。相应的阿贝尔群范畴扩张由 Ext 一次群分类（见 `thm.ext1-extensions`）；此处 $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z^2,\mathbb Z)=0$，故两类分类问题并不相同。一般万有系数分解见 `prop.h2-trivial-coefficients`。

对于系数短正合列，扩张类的提升判据见 `thm.group-cohomology-long-exact`。
