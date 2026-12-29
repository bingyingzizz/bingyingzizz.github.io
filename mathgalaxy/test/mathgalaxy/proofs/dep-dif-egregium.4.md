# 在沿母线选取的正交单位基中计算形算子的行列式
`dep-dif-egregium` · 推出 · strong 边 · 根 `../`

`def.ruled-surface` 直纹面 + `def.weingarten-map` Weingarten 变换 + `prop.weingarten-self-adjoint` 形算子的自伴性 + `thm.gauss-equation` Gauss 方程 + `prop.developable-flat` 可展曲面的零曲率判据 → `thm.developable-iff-flat` 直纹曲面的可展判据

**计算曲率。** 形算子满足 $W(e_2)=-\nu_v/\lVert b\rVert$。由形算子的自伴性，它在上述正交单位基中的矩阵为
$$\begin{pmatrix}
\langle W(e_1),e_1\rangle&D/\lVert P\rVert^2\\
D/\lVert P\rVert^2&0
\end{pmatrix}.$$
由 Gauss 方程，$K=\det W=-D^2/\lVert P\rVert^4$。因此 $K$ 恒为零等价于 $D$ 恒为零。最后由可展曲面的零曲率判据得到第四个等价条件。

> 参数沿母线的速度为 $\lVert b\rVert$。从参数导数改为单位方向导数时，要除以这个速度。
