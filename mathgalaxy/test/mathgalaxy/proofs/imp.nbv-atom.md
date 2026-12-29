# 半开区间缩向单点并取有限全变差
`imp.nbv-atom` · 推出 · strong 边 · 根 `../`

`thm.borel-measure-nbv` 测度与规范有界变差函数的一一对应 + `prop.total-variation-basics` 全变差的基本性质 + `def.measure-total-variation` 测度的全变差 + `prop.measure-basic` 测度的基本性质 → `prop.nbv-atom` 规范有界变差函数的跳跃与复测度的单点质量

固定 $x$，令 $I_n=(x-1/n,x]$，则 $I_n\downarrow\{x\}$。由全变差的基本性质，$|\mu_F|$ 为有限正测度且 $|\mu_F(I_n)-\mu_F(\{x\})|\le |\mu_F|(I_n\setminus\{x\})$。右端由测度的上连续性趋零。由对应关系，$\mu_F(I_n)=F(x)-F(x-1/n)$。更一般地，当 $x-1/n<t<x$ 时，$|\mu_F((t,x])-\mu_F(\{x\})|\le |\mu_F|(I_n\setminus\{x\})$。所以 $t\uparrow x$ 时 $F(t)=F(x)-\mu_F((t,x])$ 趋于 $F(x)-\mu_F(\{x\})$，按实部与虚部分别取单侧极限，这就是复值的左极限。

> 续见 proofs/imp.nbv-atom.2.md
