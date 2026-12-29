# Schwartz 空间对线性组合与逐点乘积封闭
`imp.schwartz-pointwise-algebra` · 推出 · strong 边 · 根 `../`

`thm.derivative-rules` 求导法则 + `def.schwartz-space` Schwartz 空间 → `prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭

按 `def.schwartz-space` 记 $p_{n,k}(f)=\sup_x |x|^k |f^{(n)}(x)|$。对实部、虚部分别求导，得 $p_{n,k}(af+bg)\le |a|p_{n,k}(f)+|b|p_{n,k}(g)$。

将复乘积按实部和虚部展开，反复使用 `thm.derivative-rules` 的乘积法则。将权重全部放到第一因子上，得到
$$p_{n,k}(fg)\le\sum_{j=0}^n\binom nj p_{j,k}(f)p_{n-j,0}(g).$$
右端各项均有限，且这两种运算都保持光滑性，故结论成立。 又实变量求导与复共轭可交换，故 $\bar f$ 光滑且 $p_{n,k}(\bar f)=p_{n,k}(f)$。
