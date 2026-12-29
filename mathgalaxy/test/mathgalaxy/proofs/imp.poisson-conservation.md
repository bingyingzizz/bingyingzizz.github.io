# 沿积分曲线求导并交换括号次序
`imp.poisson-conservation` · 推出 · strong 边 · 根 `../`

`def.poisson-bracket` Poisson 括号 + `thm.flow-local` 局部流 + `thm.mvt` Lagrange 中值定理 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.hamilton-flow` Hamilton 方程与 Liouville 定理 → `prop.poisson-conservation` Poisson 括号与守恒量

由 `prop.hamilton-flow`，给定 $H$ 唯一确定光滑向量场 $X_H$。沿每条积分曲线，由 `prop.differential-chain-rule`，复合函数的导数就是 $X_H(f)=\{f,H\}$ 在该点的值。导数恒零时，由中值定理得函数沿曲线为常数。反之，每点都有经过它的局部积分曲线，故沿所有轨道守恒迫使括号处处为零。辛形式的反对称性给出 $\{H,H\}=0$ 和 $\{f,H\}=-\{H,f\}$，故 $H$ 自身守恒。若 $X_f$ 的局部流保持 $H$，在首式中互换 $f$ 与 $H$ 得 $\{H,f\}=0$，从而 $\{f,H\}=0$，即 $f$ 守恒。
