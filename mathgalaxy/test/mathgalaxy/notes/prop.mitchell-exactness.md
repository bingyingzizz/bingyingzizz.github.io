# 全忠实正合函子的性质　`prop.mitchell-exactness`　·　说明
根 `../`

小阿贝尔范畴的 `thm.freyd-mitchell` 是这一结论的应用；这里无需小性，也无需靶是模范畴。

反映不等于保持。例如取素数 $p$，有限维 $\mathbb F_p$-向量空间到阿贝尔群的遗忘函子全忠实且正合。源中所有短正合列分裂，故 $\mathbb F_p$ 投射且内射。但阿贝尔群的短正合列
$$0\to\mathbb Z/p\xrightarrow{[a]\mapsto[pa]}\mathbb Z/p^2\xrightarrow{[b]\mapsto[b]}\mathbb Z/p\to0$$
不分裂：中项中的阶至多为 $p$ 的元素都在商映射的核中，所以无法给商映射取截面；故单射也无收缩。这表明 $E(\mathbb F_p)=\mathbb Z/p$ 既不投射也不内射。
