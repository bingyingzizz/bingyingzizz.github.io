# L'Hôpital 法则 $\implies$ Peano 余项
`imp.taylor-peano` · 推出 · strong 边 · 根 `../`

`thm.lhopital` L'Hôpital 法则 + `def.derivative` 导数 + `def.higher-derivative` 高阶导数与 C^k + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.factorial` 阶乘 → `prop.taylor-peano` Taylor 公式（Peano 余项）

$R^{(k)}(x_0)=0$（$0\le k\le n$）。先用导数定义得到
$\lim_{x\to x_0}\frac{R^{(n-1)}(x)}{n!(x-x_0)}=\frac{R^{(n)}(x_0)}{n!}=0.$
若 $n=1$，这就是所求。否则令 $D(x)=(x-x_0)^n$，则

> 续见 proofs/imp.taylor-peano.5.md
