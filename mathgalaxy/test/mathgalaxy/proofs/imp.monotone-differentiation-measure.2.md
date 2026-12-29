# 用区间质量比求右连续版本的导数，再夹住原差商
`imp.monotone-differentiation-measure` · 推出 · strong 边 · 根 `../`

`prop.monotone-jumps` 单调函数的跳跃间断点至多可数 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.rn-pointwise` Radon–Nikodym 导数的点态公式 → `thm.monotone-differentiable` 单调函数几乎处处可导

$G(x)=\inf_{t>x}F(t)$ 递增且右连续，因为 $\inf_{s>x}\inf_{t>s}F(t)=\inf_{t>x}F(t)$。取其 Lebesgue–Stieltjes 测度，限制到每个 $[-n,n]$ 得有限 Borel 测度，它在实线上正则。关于 Lebesgue 测度作分解，再用测度微分定理。在 $(-n,n)$ 内，充分小的 $h>0$ 对应的左右差商正是 $(x-h,x]$ 与 $(x,x+h]$ 上的质量除以 $h$。以 $r=2h$ 编号，两族均包含于 $B(x,r)$，相对长度为 $1/4$，都是可缩族，故几乎处处两商同趋于绝对连续部分的密度。对所有正整数 $n$ 

> 续见 proofs/imp.monotone-differentiation-measure.3.md
