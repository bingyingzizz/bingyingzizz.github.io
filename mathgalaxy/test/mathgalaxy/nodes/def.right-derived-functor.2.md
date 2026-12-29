# 左/右导出函子　`def.right-derived-functor`　·　续页（第 2 页）
[在星图里打开](../#n=def.right-derived-functor)　·　第 1 页 [nodes/def.right-derived-functor.md](./def.right-derived-functor.md)

## 陈述（续）
设 $\mathcal A,\mathcal B$ 是阿贝尔范畴，$F:\mathcal A\to\mathcal B$ 是加法函子。以下使用上链指标。

**右导出函子。** 若 $\mathcal A$ 有足够多内射对象，则定义右导出函子
$$RF:D^+(\mathcal A)\longrightarrow D^+(\mathcal B).$$
由 `thm.k-plus-injectives` 的本质满性，下有界导出范畴的每个对象都有下有界逐项内射复形代表；其全忠实性给出态射在这些代表之间唯一的同伦类。对代表及态射的同伦类逐项作用 $F$，再送入目标导出范畴，即得 $RF$。代表存在与函子良定义是两件事：存在性由上述等价保证，函子性及选择无关性见 `prop.right-derived-construction`。

> 续见 [nodes/def.right-derived-functor.3.md](./def.right-derived-functor.3.md)
