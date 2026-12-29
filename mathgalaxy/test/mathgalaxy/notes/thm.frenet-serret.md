# Frenet–Serret 公式　`thm.frenet-serret`　·　说明
根 `../`

若 $\gamma\in C^3$ 且 $\kappa>0$，则 $\kappa=\lVert\gamma''\rVert$ 和 $N=\gamma''/\kappa$ 都是 $C^1$ 的。一般情况下，证明只对 $T,N,B$ 求导，无须对 $\kappa$ 求导。

这里的反对称性与 `prop.connection-antisymmetric` 都来自对正交关系求导。反过来，给定连续的 $\kappa>0,\tau$ 即可求解此方程重建曲线，见 `thm.curve-fundamental-theorem`。
