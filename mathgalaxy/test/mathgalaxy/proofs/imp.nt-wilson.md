# Wilson 定理：把单位群的元素两两配对成逆
`imp.nt-wilson` · 推出 · strong 边 · 根 `../`

`prop.zmodn-field` 剩余类环的域判据 + `prop.root-bound` 根的个数不超过次数 + `def.factorial` 阶乘 + `def.prime` 素数 + `def.zmodn` 剩余类环 + `def.congruence` 同余 + `prop.integer-divisibility-laws` 整除的基本性质 → `cor.wilson` Wilson 定理

由 `prop.zmodn-field`，模素数 $p$ 所得的剩余类环是域。由多项式根数上界，其中二次方程至多有两个不同的根。

**正向：设 $p$ 是素数。** $p=2$：$(2-1)!=1\equiv-1\pmod2$。设 $p$ 为奇素数，$G=(\mathbb{Z}/p\mathbb{Z})^{\times}=\{1,\ldots,p-1\}$（因 $p$ 素）。域 $\mathbb{F}_p$ 中 $x^2=1$ 至多两根，即 $[1]$ 与 $[-1]$，且 $p$ 奇故 $[1]\ne[-1]$。其余 $p-3$ 个元素按 $x\leftrightarrow x^{-1}$ 配成 $(p-3)/2$ 对不同元素（$x=x^{-1}$ 即 $x^2=1$），每对乘积为 $1$。故
$$(p-1)!\equiv1\cdot(-1)\cdot1^{(p-3)/2}=-1\pmod p.$$

> 续见 proofs/imp.nt-wilson.2.md
