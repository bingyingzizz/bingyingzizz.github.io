# 平均振荡的比较估计
`imp.differentiation-general` · 推出 · strong 边 · 根 `../`

`def.lebesgue-set` Lebesgue 集 + `def.shrinks-nicely` 可缩族 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.locally-integrable` 局部可积 → `thm.differentiation-general` 可缩族的微分定理

设 $x \in L_f$，$\{E_r\}$ 可缩地趋于 $x$，即 $E_r \subseteq B(x, r)$ 且 $m(E_r) > \alpha\cdot m(B(x, r))$。

**① 比较平均振荡。** 因为 $E_r \subseteq B(x, r)$，把积分域放大到球上只会变大；再用 $m(E_r) > \alpha m(B(x, r))$ 把分母换小：

> 续见 proofs/imp.differentiation-general.2.md
