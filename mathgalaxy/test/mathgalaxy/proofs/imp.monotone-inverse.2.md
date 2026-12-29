# 介值定理与严格单调性推出反函数连续
`imp.monotone-inverse` · 推出 · strong 边 · 根 `../`

`thm.ivt` 介值定理 → `thm.monotone-inverse` 反函数连续

令 $y_{-} := f(x_0 - \varepsilon)$、$y_{+} := f(x_0 + \varepsilon)$，取 $\delta := \min\{y_0 - y_{-},\ y_{+} - y_0\} > 0$。

则 $|y - y_0| < \delta$ 时 $y_{-} < y < y_{+}$，由第 3 步的单调性得 $x_0 - \varepsilon < f^{-1}(y) < x_0 + \varepsilon$，即 $|f^{-1}(y) - x_0| < \varepsilon$。若为左端点，只需缩小误差使右侧比较点仍在区间中，取 $\delta=y_+-y_0$，就有 $x_0\le f^{-1}(y)<x_0+\varepsilon$。右端点取左侧比较点及 $\delta=y_0-y_-$，得到 $x_0-\varepsilon<f^{-1}(y)\le x_0$。以上均只考虑像区间中的点。

若 $f$ 严格递减，令 $g=-f$。由递增情形，反射后的像仍为区间，且 $f^{-1}(y)=g^{-1}(-y)$ 连续并严格递减。∎

> 严格单调性保证可逆，介值定理保证像是区间。证明反函数连续时无需假设 $f$ 一致连续。
