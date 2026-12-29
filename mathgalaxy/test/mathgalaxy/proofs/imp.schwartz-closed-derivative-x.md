# 导数平移指标，乘坐标用 Leibniz 公式
`imp.schwartz-closed-derivative-x` · 推出 · strong 边 · 根 `../`

`def.schwartz-space` Schwartz 空间 + `thm.derivative-rules` 求导法则 → `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭

**求导。** $(f')^{(n)}=f^{(n+1)}$，故 $\sup|x|^k|(f')^{(n)}|=p_{n+1,k}(f)<\infty$；$f'$ 光滑。

**乘 $x$。** $xf$ 光滑。对 $n\ge1$ 归纳（乘积法则，对实部、虚部分别用 `thm.derivative-rules`）：$(xf)^{(n)}=xf^{(n)}+nf^{(n-1)}$；$n=0$ 时 $(xf)^{(0)}=xf$。于是

$$\sup|x|^k|(xf)^{(n)}|\le p_{n,k+1}(f)+n\,p_{n-1,k}(f)<\infty\quad(n\ge1),\qquad \sup|x|^k|xf|=p_{0,k+1}(f)<\infty .$$

∎
