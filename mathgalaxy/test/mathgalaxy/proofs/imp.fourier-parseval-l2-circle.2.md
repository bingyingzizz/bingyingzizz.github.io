# 由完备标准正交族应用一般 Parseval 等式
`imp.fourier-parseval-l2-circle` · 推出 · strong 边 · 根 `../`

`prop.fourier-partial-sum-best-approximation` Fourier 部分和的最佳平方逼近 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trigonometric-polynomial-l2-circle-density` 三角多项式在圆周 L² 中的稠密性 + `thm.bessel-parseval` Bessel 与 Parseval → `thm.fourier-parseval-l2-circle` 圆周 L² 的 Fourier 均方收敛与 Parseval 等式

现在应用 `thm.bessel-parseval` 的正交基等价刻画（按闭线性张成理解），得按范数收敛的展开及 Parseval 等式。该展开中的有限部分和由有限子集按包含关系定向；对称有限集 $\{-N,\ldots,N\}$ 在这些子集中共尾，所以其部分和正是 $S_Nf$ 并按范数收敛，系数模平方的非负和也可用同一共尾序列计算。这给出两条结论，不涉及指定代表元的逐点收敛。
