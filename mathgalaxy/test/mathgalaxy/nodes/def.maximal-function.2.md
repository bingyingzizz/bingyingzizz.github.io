# 极大函数　`def.maximal-function`　·　续页（第 2 页）
[在星图里打开](../#n=def.maximal-function)　·　第 1 页 [nodes/def.maximal-function.md](./def.maximal-function.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
Let $f \in L^1_{loc}$. Define

$$Hf(x) := \sup_{r > 0} \frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y)| dy = \sup_{r > 0} A_r |f|(x)$$
This is the centered **Hardy–Littlewood maximal function** of $f$. The supremum may be infinite or unattained at any radius. In the centered case, unlike the uncentered case, every ball must be centered at $x$, not just contain $x$. Lower semicontinuity is established in `prop.maximal-lsc`, and the maximal function dominates the absolute value of the original function almost everywhere, as shown in `cor.maximal-dominates`.

> 续见 [nodes/def.maximal-function.3.md](./def.maximal-function.3.md)
