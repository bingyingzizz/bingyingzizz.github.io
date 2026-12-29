# 序拓扑　`def.order-topology`　·　说明
根 `../`

这里 $\pm\infty$ 只是射线的记号，不要求 $X$ 含有无穷元素。任意集合族都是唯一一个拓扑的子基，见 `prop.topology-basis-criterion`，所以空集和单点集也不例外。由开区间、开射线和全集组成的基见 `prop.order-topology-basis`。

实数的序拓扑就是通常拓扑，因为通常距离的开球恰是对称开区间，见 `prop.ordered-field-neighborhood-basis`。

全序子集自身的序拓扑不一定等于继承的子空间拓扑。例如取 $Y=[0,1)\cup\{2\}\subseteq\mathbb R$，在子空间拓扑中 $\{2\}$ 是开集。按 $Y$ 自身的序拓扑，含 $2$ 的开集必包含某个 $\{y\in Y:a<y\}$，其中 $a\in[0,1)$，因而还含有小于 $1$ 的点。
