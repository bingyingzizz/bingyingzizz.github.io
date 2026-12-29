# 在零测矩形中取一个截口不可测的单点集
`imp.product-incomplete` · 推出 · strong 边 · 根 `../`

`def.product-measure` 乘积测度 + `def.complete-measure` 完备测度 + `prop.section-measurable` 截口可测 → `prop.product-incomplete` 乘积测度未必完备

取 $X=\{0,1\}$，$\mathcal M=\mathcal P(X)$。令 $\mu$ 把全部质量一放在 $1$ 上。取 $Y=\{a,b\}$，$\mathcal N=\{\emptyset,Y\}$，令 $\nu(Y)=1$、$\nu(\emptyset)=0$。两者都是总质量为一的测度。第一个空间的所有子集都可测，第二个空间唯一的零集是空集，所以两个空间都完备。

矩形 $D=\{0\}\times Y$ 属于 $\mathcal M\otimes\mathcal N$，且

$$(\mu\times\nu)(D)=\mu(\{0\})\nu(Y)=0.$$

取 $A=\{(0,a)\}\subseteq D$。若 $A$ 积可测，截口可测性就要求 $A_0=\{a\}$ 属于 $\mathcal N$。但 $\mathcal N$ 只有空集和全集，矛盾。于是 $\mu\times\nu$ 不完备。

> 完备化之后，零集的每个子集都可测。此时截口只需几乎处处可测，例外点恰好可以落在第一因子的零集里。
