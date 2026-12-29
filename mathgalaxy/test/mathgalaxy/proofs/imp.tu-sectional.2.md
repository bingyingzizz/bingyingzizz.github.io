# 反称性 $\implies$ 截面曲率与基的选取无关
`imp.tu-sectional` · 推出 · strong 边 · 根 `../`

`def.sectional-curvature` 截面曲率 + `prop.curvature-tensor-symmetries` 曲率张量的对称性 + `def.gauss-curvature` Gauss 曲率 → `prop.sectional-curvature-invariance` 截面曲率的良定义性与逐点常曲率公式

**二维即高斯曲率。** $\dim M = 2$ 时只有 $\sigma = T_{p}M$ 一个截面。取 $g$-单位正交基 $e_{1},e_{2}$，分母为 $1$，故

$$K = \langle R(e_{1},e_{2})e_{2},e_{1}\rangle = R_{1221} ,$$

与 `def.gauss-curvature` 的 $K = R_{1221}/\det(g_{ij})$ 在正交基下相同。

**常曲率情形。** 若所有截面曲率都是 $K$，则 $R(X,Y)Z = K\bigl(\langle Y,Z\rangle X-\langle X,Z\rangle Y\bigr)$。记 $R(X,Y,Z,W):=\langle R(X,Y)Z,W\rangle$，$R_{K}(X,Y,Z,W):=K\bigl(\langle Y,Z\rangle\langle X,W\rangle-\langle X,Z\rangle\langle Y,W\rangle\bigr)$，$T:=R-R_{K}$。

> 续见 proofs/imp.tu-sectional.3.md
