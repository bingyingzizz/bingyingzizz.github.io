# 在核的正交补中构造代表向量
`imp.fa-projsubspace-riesz` · 推出 · strong 边 · 根 `../`

`thm.projection-subspace` 闭子空间的正交投影 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `def.dual-banach` 连续对偶空间 + `prop.operator-norm` 算子范数与最小有界常数 + `def.conjugate-vector-space` 共轭向量空间 → `thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间）

若 $\varphi=0$，取 $y=0$。否则由连续性，$E=\ker\varphi$ 是闭真子空间。取 $w\notin E$，利用闭子空间的正交投影，令 $z=w-P_Ew\in E^\perp$。因 $P_Ew\in E$，有 $\varphi(z)=\varphi(w)\ne0$。给定 $x\in H$，令 $\lambda=\varphi(x)/\varphi(z)$，则 $e=x-\lambda z\in E$。所以 $H=E\oplus\operatorname{span}\{z\}$。

> 续见 proofs/imp.fa-projsubspace-riesz.2.md
