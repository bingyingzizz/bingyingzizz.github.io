# 弧长　`def.arc-length`　·　续页（第 2 页）
[在星图里打开](../#n=def.arc-length)　·　第 1 页 [nodes/def.arc-length.md](./def.arc-length.md)

## 陈述（续）
设 $\gamma:[a,b]\to\mathbb{R}^{3}$ 是 $C^{1}$ 参数曲线，$a<b$。它的**弧长**是

$$L(\gamma) := \int_{a}^{b}\lVert\gamma'(t)\rVert\,\mathrm{d}t ,\qquad \lVert\gamma'(t)\rVert = \sqrt{x'(t)^{2}+y'(t)^{2}+z'(t)^{2}} .$$

对 $a\le\alpha\le\beta\le b$，$\gamma$ 在子区间 $[\alpha,\beta]$ 上的弧长是原速度的模的积分 $\int_\alpha^\beta\lVert\gamma'(t)\rVert\,\mathrm dt$。当 $\alpha=\beta$ 时约定积分为零，故单点子区间上的长度为零。这只是对积分的约定，单点上不另定义参数曲线或导数。

对一般区间 $I$ 上的 $C^1$ 参数曲线，从 $t_{0}\in I$ 量起的**弧长函数**是

$$s(t) := \int_{t_{0}}^{t}\lVert\gamma'(u)\rVert\,\mathrm{d}u ,\qquad t\in I.$$
若 $\lVert\gamma'(t)\rVert\equiv 1$，称 $\gamma$ 是**弧长参数化**（单位速参数化）。此时 $s(t)=t-t_0$，弧长就是参数之差。常用 $s$ 记这样的参数、$T := \gamma'(s)$ 记单位切向量。

> 续见 [nodes/def.arc-length.3.md](./def.arc-length.3.md)
