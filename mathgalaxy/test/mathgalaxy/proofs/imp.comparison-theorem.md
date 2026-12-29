# 逐层提升映射并构造同伦
`imp.comparison-theorem` · 推出 · strong 边 · 根 `../`

`def.resolution` 消解 + `def.projective-object` 投射 / 内射对象 + `def.homotopy` 同伦 → `thm.comparison-theorem` 比较定理

**证明（一）存在性：逐层抬升。**
链映射提升的增广交换图如下，各层横箭头为原消解的微分：

$$\begin{array}{ccccccc}\cdots&\longrightarrow&P_1&\xrightarrow{d_1}&P_0&\xrightarrow{\varepsilon_P}&M\\ &&{\scriptstyle\varphi_1}\downarrow&&{\scriptstyle\varphi_0}\downarrow&&\downarrow{\scriptstyle f}\\ \cdots&\longrightarrow&Q_1&\xrightarrow{e_1}&Q_0&\xrightarrow{\varepsilon_Q}&N\end{array}$$

把 `def.resolution` 中的消解按链指标书写，增广箭头记为 $d_0=\varepsilon_P$ 与 $e_0=\varepsilon_Q$。第 $0$ 层：$f\varepsilon_{P} : P_{0} \to N$ 沿满射 $\varepsilon_{Q} : Q_{0} \twoheadrightarrow N$ 抬升。

> 续见 proofs/imp.comparison-theorem.2.md
