# 将标准消解的前两个微分转置
`imp.h1-crossed` · 推出 · strong 边 · 根 `../`

`prop.group-cohom-compute` 用标准消解计算群上同调 + `def.crossed-homomorphism` 交叉同态 + `def.cohomology` 同调 → `thm.h1-crossed` 一维上同调与交叉同态

由 `prop.group-cohom-compute`，展开标准上链的前两个微分即得
$$\delta^0(m)(g)=gm-m,\qquad\delta^1(d)(g,h)=g d(h)-d(gh)+d(g).$$
按交叉同态的定义，$\ker\delta^1=Z^1(G,M)$，$\operatorname{im}\delta^0=B^1(G,M)$。微分是 $R$-线性，且 $\delta^1\delta^0=0$，所以二者是所述子模，取商给出一次上同调。作用平凡时 $\delta^0=0$，交叉同态条件就是普通的群同态条件，得到最后的同构。
