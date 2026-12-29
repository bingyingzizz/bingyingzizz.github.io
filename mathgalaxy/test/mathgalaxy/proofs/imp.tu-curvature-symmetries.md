# 保度量 $+$ 无挠 $\implies$ 曲率张量的四条对称性
`imp.tu-curvature-symmetries` · 推出 · strong 边 · 根 `../`

`def.curvature-tensor` Riemann 曲率张量 + `def.affine-connection` 仿射联络 → `prop.curvature-tensor-symmetries` 曲率张量的对称性

记 $R(X,Y,Z,W):=\langle R(X,Y)Z,W\rangle$。$R$ 对函数线性。事实上将第一变量乘以函数，联络 Leibniz 法则中出现的函数导数项与括号修正项抵消，第二变量由反称性同理；第三变量的交叉项成对抵消，函数上的二阶交换子又等于括号作用。故可用任意向量场；

(1) **对 $X,Y$ 反称**：$R(X,Y)=[\nabla_{X},\nabla_{Y}]-\nabla_{[X,Y]}$ 中交换 $X,Y$，每一项都反号。

> 续见 proofs/imp.tu-curvature-symmetries.2.md
