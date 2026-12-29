# 逐项定义 $\implies$ 对形式与对链都线性
`imp.spivak-chain-linear` · 推出 · strong 边 · 根 `../`

`prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.integral-linear` 积分的线性与区间可加 + `def.integral-on-chain` 链上的积分 → `prop.integral-chain-linear` 链上积分的双线性

固定方块 $c$，拉回对实系数线性。若 $c^*\omega=f\,\mathrm dx^1\wedge\cdots\wedge\mathrm dx^k$、$c^*\eta=h\,\mathrm dx^1\wedge\cdots\wedge\mathrm dx^k$，则由普通积分的实线性，
$$\int_c(a\omega+b\eta)=\int_{I^k}(af+bh)=a\int_c\omega+b\int_c\eta.$$
零次积分取函数值，亦成立。对有限整数链按链的积分定义求和，仍有此实线性。对链本身，定义 $\int_{\sum_l n_lc_l}\omega=\sum_l n_l\int_{c_l}\omega$ 给出整数线性，包括 $\int_{-c}\omega=-\int_c\omega$。
