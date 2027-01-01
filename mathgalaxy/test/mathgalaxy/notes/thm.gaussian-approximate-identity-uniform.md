# Gauss 核对有界一致连续函数的一致逼近　`thm.gaussian-approximate-identity-uniform`　·　说明
根 `../`

不要求 $f\in L^1(\mathbb R)$；也不能把这一点态一致收敛推广到任意 $L^1$ 函数。例如取代表元 $f=\mathbf1_{[0,1]}$，则 $f(0)=1$，但 $(f*K_\delta)(0)=\int_0^1K_\delta(t)\,dt\to1/2$，故不能在整轴一致收敛到这个给定代表元。Schwartz 情形见 `cor.approximate-identity-schwartz`。
