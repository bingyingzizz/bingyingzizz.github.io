# 反称性 $\implies$ 截面曲率与基的选取无关
`imp.tu-sectional` · 推出 · strong 边 · 根 `../`

`def.sectional-curvature` 截面曲率 + `prop.curvature-tensor-symmetries` 曲率张量的对称性 + `def.gauss-curvature` Gauss 曲率 → `prop.sectional-curvature-invariance` 截面曲率的良定义性与逐点常曲率公式

(b) 把 (a) 中的 $X$ 换成 $X+W$ 并展开，用 (a) 消去 $T(X,Y,Z,X)$ 与 $T(W,Y,Z,W)$，得 $T(X,Y,Z,W)=-T(W,Y,Z,X)$。即 $T$ 在第 $1,4$ 个变元互换下反号；它在第 $1,2$ 个与第 $3,4$ 个变元互换下也反号。三个对换 $(1\,2)$、$(1\,4)$、$(3\,4)$ 生成 $S_{4}$，故 $T$ 对一切变元全反称。

(c) 全反称时，三个变元的轮换是偶置换，第一Bianchi 恒等式的三项都等于 $T(X,Y,Z,W)$，于是 $3T(X,Y,Z,W)=0$，$T=0$。

所以 $R=R_{K}$，即 $R(X,Y)Z=K\bigl(\langle Y,Z\rangle X-\langle X,Z\rangle Y\bigr)$。

∎
