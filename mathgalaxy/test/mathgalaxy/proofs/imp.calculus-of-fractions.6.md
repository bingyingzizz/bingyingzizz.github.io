# 右分式演算的三条条件 $\implies$ 单屋顶分式给出局部化
`imp.calculus-of-fractions` · 推出 · strong 边 · 根 `../`

`def.localization` 范畴的局部化 + `def.right-calculus-of-fractions` 右分式演算 → `prop.calculus-of-fractions` 分式演算下的局部化

**泛性质。** 记所得小范畴为 $\mathrm{Frac}$，$\gamma(f)=[1,f]$。取方块 $(X,1,f)$ 得 $\gamma(g)\gamma(f)=\gamma(gf)$，故 $\gamma$ 是函子。对 $w:X\to Y$ 属于 $W$，$\gamma(w)$ 的逆是 $[w,1_X]$：一个复合直接等于 $[1_X,1_X]$，另一个等于 $[w,w]$，而 $(w,w)\sim(1_Y,1_Y)$。设函子 $H:\mathcal{C}\to\mathcal{D}$ 把 $W$ 送到同构，令 $\bar H[s,f]=H(f)H(s)^{-1}$。当 $sa\in W$ 时 $H(a)$ 可逆，故 $\bar H$ 良定义。对复合 $[sm,gf']$，$H(m)$ 可逆且 $H(f')=H(t)^{-1}H(f)H(m)$，代入即得 $\bar H$ 保复合；显然 $\bar H\gamma=H$。又 $[s,f]=\gamma(f)\gamma(s)^{-1}$，故这样的 $\bar H$ 唯一。

所以 $\mathrm{Frac}$ 连同 $\gamma$ 满足 `def.localization` 的两项要求。$\blacksquare$
