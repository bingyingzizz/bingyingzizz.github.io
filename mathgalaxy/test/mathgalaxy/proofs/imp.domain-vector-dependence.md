# 在分式域中使用交换引理
`imp.domain-vector-dependence` · 推出 · strong 边 · 根 `../`

`def.int-domain` 整环 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `def.linear-independence` 线性无关 + `thm.steinitz` Steinitz 交换引理 → `lem.domain-vector-dependence` 整环上的向量线性相关

令 $K=\operatorname{Frac}(R)$，由分式域的构造与泛性质，原环嵌入 $K$。标准坐标向量 $e_1,\ldots,e_n$ 生成 $K$-向量空间 $K^n$。由 Steinitz 交换引理，$K^n$ 中线性无关组的元素个数至多为 $n$，故 $v_1,\ldots,v_{n+1}$ 在 $K$ 上线性相关（$R$ 经分式域嵌入视为 $K$ 的子环）。

取关系 $\sum_i (b_i/c_i)v_i=0$，其中 $b_i,c_i\in R$，$c_i\ne0$，且至少一个 $b_i\ne0$。乘以 $c=\prod_i c_i\ne0$ 得 $a_i=b_i\prod_{j\ne i}c_j\in R$，至少一个非零。$R^n\hookrightarrow K^n$ 单射，故所得关系在 $R^n$ 中成立。
