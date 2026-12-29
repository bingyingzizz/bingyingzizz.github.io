# 密度型测度绝对连续　`ex.density-abs-continuous`　·　说明
根 `../`

由 `prop.integral-gives-ac`，积分给出有限正测度且 $\nu\ll\mu$。定义式对每个可测集成立，所以 `def.rn-derivative` 给出导数的几乎处处相等类。反过来，从绝对连续性得到密度要用 `thm.lebesgue-radon-nikodym`，密度的链式法则见 `prop.rn-chain-rule`。

取 $A=\{0\}$，有 $\mu(A)=0$ 且 $\delta_0([0,1]\setminus A)=0$，满足 `def.mutually-singular`。因此 $\nu+\delta_0$ 的 Lebesgue 分解中，绝对连续部分为 $\nu$，奇异部分为 $\delta_0$。对规范有界变差函数与其增量测度的关系，见 `prop.ac-iff-measure-ac`。
