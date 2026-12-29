# 用内射嵌入的余核表示扩张，再沿代表态射拉回
`imp.ext-one-extensions` · 推出 · strong 边 · 根 `../`

`prop.ext-is-rhom` Ext 就是导出 Hom + `def.projective-object` 投射 / 内射对象 + `def.fibered-product` 纤维积 / 纤维余积 + `def.split-exact` 分裂短正合列 + `thm.five-lemma` 五引理 + `def.abelian-category` 阿贝尔范畴 → `prop.ext-one-extensions` 一次 Ext 分类扩张

取短正合列 $0\to N\xrightarrow i I\xrightarrow q C\to0$，其中 $I$ 内射。接上 $C$ 的内射消解 $C\to J^0\to J^1\to\cdots$，即得 $N$ 的内射消解。对其取 $\operatorname{Hom}(M,-)$，一次闭链恰是经 $C\hookrightarrow J^0$ 分解的映射，故由`prop.ext-is-rhom`得
$$\operatorname{Ext}^1(M,N)\cong\operatorname{Hom}(M,C)/q_*\operatorname{Hom}(M,I).$$

> 续见 proofs/imp.ext-one-extensions.2.md
