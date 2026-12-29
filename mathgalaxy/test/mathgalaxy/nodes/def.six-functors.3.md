# 六函子形式　`def.six-functors`　·　续页（第 3 页）
[在星图里打开](../#n=def.six-functors)　·　第 1 页 [nodes/def.six-functors.md](./def.six-functors.md)　·　上一页 [nodes/def.six-functors.2.md](./def.six-functors.2.md)

## 陈述（续）
- 每个概形 $X$ 给一个闭对称幺半三角范畴 $D(X)$（固定任意 $A\in D(X)$ 后，$A\otimes_X-$ 的右伴随为内部 $\operatorname{Hom}_X(A,-)$，其取值仍在 $D(X)$）；
- 每个映射 $f : X \to Y$ 给**对称幺半拉回** $f^* : D(Y) \to D(X)$，它有右伴随 $f_*$（推前）；
- 每个（满足适当条件的）映射 $f : X \to Y$ 给**紧支撑推前** $f_! : D(X) \to D(Y)$（在经典层论中对应支撑到基底的映射固有，逐纤维紧并不足够），它有右伴随 $f^!$（例外拉回）。

合计六个函子：$\otimes,\ \operatorname{Hom},\ f^*,\ f_*,\ f_!,\ f^!$。它们应当满足：

**(i)** $f$ 固有 $\implies f_! = f_*$；**(ii)** $f$ 平展 $\implies f^! = f^*$；

**(iii) Verdier 对偶**：$f_* \operatorname{Hom}_X(A, f^!B) \cong \operatorname{Hom}_Y(f_!A, B)$；

> 续见 [nodes/def.six-functors.4.md](./def.six-functors.4.md)
