# 保度量 $+$ 无挠 $\implies$ 曲率张量的四条对称性
`imp.tu-curvature-symmetries` · 推出 · strong 边 · 根 `../`

`def.curvature-tensor` Riemann 曲率张量 + `def.affine-connection` 仿射联络 → `prop.curvature-tensor-symmetries` 曲率张量的对称性

(3) **两对指标可交换**。记 $[ab|cd]=R(a,b,c,d)$，它对 $(a,b)$ 与 $(c,d)$ 各自反称。把 (4) 的内积 $\langle\cdot,W\rangle$ 写成 $[XY|ZW]+[YZ|XW]+[ZX|YW]=0$ 并对 $(X,Y,Z,W)$ 的四个轮换位置分别写出：
$$\begin{aligned}
&[XY|ZW]+[YZ|XW]+[ZX|YW]=0,\\
&[YZ|WX]+[ZW|YX]+[WY|ZX]=0,\\
&[ZW|XY]+[WX|ZY]+[XZ|WY]=0,\\
&[WX|YZ]+[XY|WZ]+[YW|XZ]=0.
\end{aligned}$$
四式相加，用 (1)(2) 的反称性，$[XY|ZW]$ 与 $[XY|WZ]$、$[YZ|XW]$ 与 $[YZ|WX]$、$[ZW|YX]$ 与 $[ZW|XY]$、$[WX|ZY]$ 与 $[WX|YZ]$ 两两相消，剩下 $2[ZX|YW]+2[WY|ZX]=0$，即 $[ZX|YW]=[YW|ZX]$。

> 续见 proofs/imp.tu-curvature-symmetries.6.md
