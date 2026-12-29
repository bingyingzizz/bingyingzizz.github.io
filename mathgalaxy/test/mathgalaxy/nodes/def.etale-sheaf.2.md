# 平展层　`def.etale-sheaf`　·　续页（第 2 页）
[在星图里打开](../#n=def.etale-sheaf)　·　第 1 页 [nodes/def.etale-sheaf.md](./def.etale-sheaf.md)

## 陈述（续）
设 $X$ 是概形。小平展景 $X_{\mathrm{\acute et}}$ 的对象是平展态射 $U\to X$，态射是 $X$ 上的态射。覆盖是像的并等于 $U$ 的平展态射族 $\{U_i\to U\}$。对象的大小取在固定的宇宙内。

本条取阿贝尔群值。**平展层**就是这个景上的阿贝尔层，即反变函子 $F:X_{\mathrm{\acute et}}^{\mathrm{op}}\to\mathbf{Ab}$，使每个覆盖对应的序列

$$0\longrightarrow F(U)\longrightarrow\prod_i F(U_i)\xrightarrow{\delta}\prod_{i,j} F(U_i\times_U U_j)$$

正合。第二个箭头取各个限制，$\delta((s_i))_{ij}=p_1^*s_i-p_2^*s_j$，其中 $p_1,p_2$ 是纤维积的两个投影。

> 续见 [nodes/def.etale-sheaf.3.md](./def.etale-sheaf.3.md)
