# 遗忘函子　`def.forgetful-functor`　·　续页（第 2 页）
[在星图里打开](../#n=def.forgetful-functor)　·　第 1 页 [nodes/def.forgetful-functor.md](./def.forgetful-functor.md)

## 陈述（续）
**遗忘函子**通常指忘掉对象的部分结构、保留相应底层数据的函子。下列例子在态射上保留底层映射：

- 从拓扑空间范畴出发，$\mathbf{Top}\to\mathbf{Set}$ 忘掉拓扑；
- 从群范畴出发，$\mathbf{Grp}\to\mathbf{Set}$ 忘掉群运算与单位元；
- 从向量空间范畴出发，$\mathbf{Vect}_K\to\mathbf{Set}$ 忘掉加法与数乘，$\mathbf{Vect}_K\to\mathbf{Ab}$ 只忘掉数乘，保留加法群。

这个名称涵盖一类函子，使用时须指明源范畴、靶范畴和保留的数据。具体范畴上的指定忠实底集函子是遗忘函子的一个典型情形，见 `def.concrete-category`。

> 续见 [nodes/def.forgetful-functor.3.md](./def.forgetful-functor.3.md)
