# 开映射 $\implies$ 逆算子有界
`imp.fa-bounded-inverse` · 推出 · strong 边 · 根 `../`

`thm.open-mapping-banach` 开映射定理（Banach 版） + `def.bounded-operator` 有界线性算子 → `thm.bounded-inverse` 逆算子定理

双射线性算子 $u$ 的逆仍线性。由开映射定理，$u$ 为开映射，所以对每个开集 $U\subseteq E$，$(u^{-1})^{-1}(U)=u(U)$ 在 $F$ 中开，逆映射连续。

更具体地，由同一定理，存在 $c>0$ 使 $cB_F\subseteq u(B_E)$，这里取闭单位球。对 $y\ne0$，取 $x\in B_E$ 满足 $u(x)=cy/\|y\|$。由单射性和线性，$u^{-1}y=(\|y\|/c)x$，故 $\|u^{-1}y\|\le\|y\|/c$。$y=0$ 时该界同样成立，按有界线性算子的定义得到结论。

> 常数 $c$ 控制像中包含的球，也直接给出逆算子范数的上界 $1/c$。
