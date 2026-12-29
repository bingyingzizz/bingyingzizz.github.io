# 分离等距像外的点，用自反性把分离泛函写成求值
`imp.fa-perfectpairing-riesz` · 推出 · strong 边 · 根 `../`

`def.perfect-pairing` 完美配对 + `def.reflexive-space` 自反空间 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.hahn-banach` Hahn–Banach 定理 + `prop.dual-complete` 连续对偶空间完备 → `thm.riesz-perfect-pairing` Riesz 表示定理（完美配对）

**反向。** 若 $T,S$ 都满射，先由等距性把 $X,Y$ 分别认同为对偶空间 $Y^*,X^*$，由 `prop.dual-complete` 知二者完备。任取 $\xi\in X^{**}$，则 $\xi\circ S\in Y^*$，故有 $x\in X$ 使 $\xi\circ S=Tx$。给定 $\psi\in X^*$，取 $y$ 使 $Sy=\psi$，便有
$$\xi(\psi)=\xi(Sy)=(Tx)(y)=B(x,y)=\psi(x).$$
这正是自然映射 $X\to X^{**}$ 满射。交换两侧同样得到 $Y$ 自反。若两者都自反，第二条已经分别给出两个满射。
