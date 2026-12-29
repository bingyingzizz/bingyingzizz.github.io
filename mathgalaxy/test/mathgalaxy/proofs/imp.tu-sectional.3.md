# 反称性 $\implies$ 截面曲率与基的选取无关
`imp.tu-sectional` · 推出 · strong 边 · 根 `../`

`def.sectional-curvature` 截面曲率 + `prop.curvature-tensor-symmetries` 曲率张量的对称性 + `def.gauss-curvature` Gauss 曲率 → `prop.sectional-curvature-invariance` 截面曲率的良定义性与逐点常曲率公式

由 `prop.curvature-tensor-symmetries`，$R$ 满足对 $(X,Y)$ 反称、对 $(Z,W)$ 反称、换对对称 $R(X,Y,Z,W)=R(Z,W,X,Y)$、第一Bianchi 恒等式 $R(X,Y,Z,W)+R(Y,Z,X,W)+R(Z,X,Y,W)=0$；$R_{K}$ 的这四条由定义直接验证。故 $T$ 也满足这四条，并且由截面曲率为 $K$ 得 $T(X,Y,Y,X)=0$（$X,Y$ 线性相关时两边都是 $0$）。下证 $T=0$（只有两对反称不够，换对对称与Bianchi 恒等式都要用到）。

(a) 固定 $X$，令 $A(Y,Z):=T(X,Y,Z,X)$。由换对对称与两对反称，$A(Y,Z)=T(Z,X,X,Y)=T(X,Z,Y,X)=A(Z,Y)$，即 $A$ 对称；又 $A(Y,Y)=0$，极化得 $A(Y,Z)+A(Z,Y)=0$。所以 $A\equiv0$，即 $T(X,Y,Z,X)=0$ 对一切 $X,Y,Z$ 成立。

> 续见 proofs/imp.tu-sectional.4.md
