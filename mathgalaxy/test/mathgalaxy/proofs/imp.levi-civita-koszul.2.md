# 由无挠和保度量性解出公式并局部粘合
`imp.levi-civita-koszul` · 推出 · strong 边 · 根 `../`

`def.affine-connection` 仿射联络 + `def.riemannian-metric` Riemann 度量 + `def.lie-bracket` Lie 括号 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `def.torsion-free-connection` 无挠联络 + `def.metric-compatible-connection` 保度量联络 → `prop.levi-civita-connection` Levi-Civita 联络存在唯一性

**局部存在。** 在图卡中记 $g_{ij}=g(\partial_i,\partial_j)$。矩阵正定可逆，逆矩阵由余子式除以非零行列式给出光滑系数 $g^{ij}$。定义
$$\Gamma^k_{ij}=\frac12g^{k\ell}(\partial_i g_{j\ell}+\partial_jg_{i\ell}-\partial_\ell g_{ij}),\qquad
\nabla_XY=(X^i\partial_iY^k+\Gamma^k_{ij}X^iY^j)\partial_k.$$
由坐标公式直接看出第一变量光滑函数线性、第二变量实线性，并由乘积法则有 $\nabla_X(fY)=(Xf)Y+f\nabla_XY$。所以它是局部仿射联络。由于 $\Gamma^k_{ij}=\Gamma^k_{ji}$，两个联络导数作差时二次项抵消，余下 Lie 括号的坐标表达，故无挠。又由定

> 续见 proofs/imp.levi-civita-koszul.3.md
