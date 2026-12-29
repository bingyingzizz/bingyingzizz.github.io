# 由无挠和保度量性解出公式并局部粘合
`imp.levi-civita-koszul` · 推出 · strong 边 · 根 `../`

`def.affine-connection` 仿射联络 + `def.riemannian-metric` Riemann 度量 + `def.lie-bracket` Lie 括号 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `def.torsion-free-connection` 无挠联络 + `def.metric-compatible-connection` 保度量联络 → `prop.levi-civita-connection` Levi-Civita 联络存在唯一性

**唯一性。** 把保度量性对 $(X,Y,Z)$、$(Y,Z,X)$、$(Z,X,Y)$ 各写一次，前两式相加减第三式；用无挠性 $\nabla_XY-\nabla_YX=[X,Y]$ 将差项改写成 Lie 括号，得
$$2g(\nabla_XY,Z)=Xg(Y,Z)+Yg(Z,X)-Zg(X,Y)+g([X,Y],Z)-g([Y,Z],X)+g([Z,X],Y).$$
对每个点，度量非退化，给出与任意 $Z$ 的内积就唯一确定 $\nabla_XY$。

> 续见 proofs/imp.levi-civita-koszul.2.md
