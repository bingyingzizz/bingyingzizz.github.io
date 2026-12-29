# 在沿母线选取的正交单位基中计算形算子的行列式
`dep-dif-egregium` · 推出 · strong 边 · 根 `../`

`def.ruled-surface` 直纹面 + `def.weingarten-map` Weingarten 变换 + `prop.weingarten-self-adjoint` 形算子的自伴性 + `thm.gauss-equation` Gauss 方程 + `prop.developable-flat` 可展曲面的零曲率判据 → `thm.developable-iff-flat` 直纹曲面的可展判据

**沿母线选基。** 记 $P=X_u\times X_v$，单位法向为 $\nu=P/\lVert P\rVert$。固定 $u$ 时，$X_v=b$ 不随 $v$ 变化。令
$$e_2=\frac{b}{\lVert b\rVert},\qquad Q=X_u-\langle X_u,e_2\rangle e_2,\qquad e_1=\frac{Q}{\lVert Q\rVert}.$$
正则性保证 $b,Q$ 都非零。由 $P=Q\times b$，有 $\lVert Q\rVert=\lVert P\rVert/\lVert b\rVert$，且 $e_1\times e_2=\nu$。

> 续见 proofs/dep-dif-egregium.2.md
