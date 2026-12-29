# 振幅判据 $\implies$ 线性与区间可加
`imp.integral-linear` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `prop.darboux-refinement` Darboux 和的夹逼与加细单调性 + `def.riemann-integrable` Riemann 可积 → `prop.integral-linear` 积分的线性与区间可加

任一分割都可加细以包含分点而不增大振幅和。整个区间的振幅和是两段非负振幅和之和，反过来两段的分割可合并，故由振幅判据，整个区间的振幅和可以任意小当且仅当两段都可以，故可积性等价；

分别将两段等分为 $n$ 份，合并成全区间的分割，每段取左端点为标记。全区间的标记和恰等于两段标记和之和。令 $n\to\infty$，三者网格均趋于零，取极限得 $\int_a^b f = \int_a^c f + \int_c^b f$。

∎

> 和的振幅不超过各项振幅之和。结合共同加细和可积性判据，可由此证明两个可积函数的和仍可积。
