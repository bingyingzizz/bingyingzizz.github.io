# 依测度收敛　`def.convergence-in-measure`　·　说明
根 `../`

把大于号换成大于或等于号，定义不变，因为 $\{|f_n-f|\ge\delta\}\subseteq\{|f_n-f|>\delta/2\}$。概率测度下，这种收敛称为依概率收敛。

这里在整个 $X$ 上计算测度，不能只看有限测度集。在实轴上取 Lebesgue 测度，$\mathbf1_{(n,n+1)}$ 限制到任意有限测度集后都依测度收敛到零，在整条实轴上却不依测度收敛。

极限的唯一性与收敛子列见 `prop.measure-limit-unique`。
