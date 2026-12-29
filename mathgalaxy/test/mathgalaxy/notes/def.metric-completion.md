# 度量完备化　`def.metric-completion`　·　说明
根 `../`

常把完备化空间记作 $\widehat X$。存在性与唯一性见 `thm.metric-completion`。

同一集合取不同距离，完备化可以不同。有理数域取通常距离时，完备化为实数域。改用 $p$ 进距离时，得到 $p$ 进数域。完成这一构造只用距离，域运算还需另行延拓，见 `thm.valued-field-completion`。

半范数阿贝尔群的完备化见 `prop.banach-ab-completion`。那里的典范映射 $j:M\to\widehat M$ 把半范数为零的元素都送到零，所以一般不是单射。若半范数是范数，则对距离 $\|x-y\|$ 而言，$\widehat M$ 连同 $j$ 就是度量完备化，另外还带有群结构。
