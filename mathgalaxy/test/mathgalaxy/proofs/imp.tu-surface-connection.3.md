# 验证切向投影联络的公理，并由差张量证明唯一性
`imp.tu-surface-connection` · 推出 · strong 边 · 根 `../`

`prop.surface-induced-metric` 浸入曲面的诱导度量 + `def.affine-connection` 仿射联络 + `def.connection-form` 联络形式 + `def.lie-bracket` Lie 括号 + `thm.gram-schmidt` Gram–Schmidt 正交化 → `prop.surface-induced-connection` 曲面的切向投影联络

若还有另一条这样的联络，记两者之差为 $A$。由联络公理，$A$ 对两个变量均光滑函数线性。无挠性使 $a(X,Y,Z)=\langle A(X,Y),Z\rangle$ 对前两个变量对称，保度量性使它对后两个变量反称。因此
$$a(X,Y,Z)=a(Y,X,Z)=-a(Y,Z,X)=-a(Z,Y,X)=a(Z,X,Y)=a(X,Z,Y)=-a(X,Y,Z).$$
故 $a=0$，由度量非退化得 $A=0$。最后，投影公式中代入 $Y=e_j$，系数 $\langle\mathrm de_j(X),e_i\rangle$ 正是联络形式 $\omega^i_{\ j}(X)$。∎
