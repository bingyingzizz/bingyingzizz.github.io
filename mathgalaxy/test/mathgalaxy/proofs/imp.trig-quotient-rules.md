# 平方和的导数为零，再用商法则
`imp.trig-quotient-rules` · 推出 · strong 边 · 根 `../`

`prop.trig-derivatives` 正弦与余弦的复导数 + `thm.derivative-rules` 求导法则 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 + `def.tan-cot-sec` 正切、余切、正割、余割 → `prop.trig-quotient-rules` 三角函数的平方恒等式与商的导数

由 `prop.trig-derivatives` 和 `thm.derivative-rules`，平方和的导数是 $2\sin x\cos x-2\cos x\sin x=0$。由 `cor.constant-iff-zero-derivative` 它恒等于在零点的值 $1$。分别除以 $\cos^2x$ 和 $\sin^2x$，就得到两条恒等式。

按 `def.tan-cot-sec` 逐式求导。正切与余切的商法则分子分别为 $\cos^2x+\sin^2x$ 和 $-\sin^2x-\cos^2x$，分母分别为 $\cos^2x$ 和 $\sin^2x$。对两个倒数求导得到 $\sin x/\cos^2x$ 和 $-\cos x/\sin^2x$，再按定义拆成乘积。
