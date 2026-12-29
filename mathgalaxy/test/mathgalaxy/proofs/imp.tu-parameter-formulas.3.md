# 对弧长换参逐次求导，再计算混合积
`imp.tu-parameter-formulas` · 推出 · strong 边 · 根 `../`

`prop.unit-speed-parametrization` 单位速参数的存在与唯一性 + `thm.derivative-rules` 求导法则 + `def.frenet-frame` 曲率与挠率 + `thm.frenet-serret` Frenet–Serret 公式 + `prop.cross-product-laws` 叉积的运算律 → `prop.frenet-parameter-formulas` 任意参数下的曲率与挠率

换成 $\gamma\circ u$ 后，速度的模多出因子 $|u'|$，叉积多出因子 $(u')^3$。三阶导数为 $(u')^3\gamma^{(3)}$ 加上速度与加速度的线性组合，后两项与叉积正交。于是挠率分子、分母都多出 $(u')^6$，两式在 $u'<0$ 时也不变。
