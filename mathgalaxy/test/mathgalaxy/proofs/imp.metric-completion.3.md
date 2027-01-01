# 对 Cauchy 列取商，再用稠密性确定等距映射
`imp.metric-completion` · 推出 · strong 边 · 根 `../`

`def.metric-completion` 度量完备化 + `def.complete` 完备 + `def.quotient-set` 商集与等价类 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `thm.real-complete-metric` ℝ 是完备度量空间 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `def.countable-choice` 可数选择公理 + `prop.limit-order-preservation` 极限的保序性 → `thm.metric-completion` 度量完备化定理

令 $x\sim y$ 表示 $D(x,y)=0$。以上性质说明这是等价关系，且
$$|D(x,y)-D(x',y')|\le D(x,x')+D(y,y').$$
故 $D$ 在商集 $\widehat X$ 上给出与代表无关的距离 $\widehat d$。距离为零恰好表示两列属于同一类。常值列给出的映射 $i$ 保持距离，故为单射。

**稠密性与完备性。** 给定 $\xi=[x_n]$ 和 $\varepsilon>0$，当 $m,n$ 充分大时 $d(x_m,x_n)<\varepsilon/2$。固定这样的 $m$，令 $n\to\infty$ 得 $\widehat d(i(x_m),\xi)\le\varepsilon/2$，故 $i(x_m)\to\xi$。

> 续见 proofs/imp.metric-completion.4.md
