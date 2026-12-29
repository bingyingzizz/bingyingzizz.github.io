# 幂等　`def.idempotent`
幂等算子
layer 10 · 定义 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=def.idempotent)　·　[节点索引](../index.md)

相关性质与结果 · [幂等算子与有序直和分解](./prop.idempotent-splitting.md) · [幂等算子的对角形](./cor.idempotent-diagonal.md)

设 $P:V\to V$ 是从向量空间 $V$ 到自身的线性映射，即线性算子。若 $P^2=P$，即对每个 $v$ 都有 $P(Pv)=Pv$，称 $P$ **幂等**。这样的算子也叫投影算子，不要求正交。方阵的幂等性同样由 $A^2=A$ 定义。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.idempotent.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.idempotent.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §3B, Exercise 27

## 说明
例如 $P(x,y)=(x+y,0)$ 把实平面投到横轴。再作用一次仍得 $(x+y,0)$。点 $(0,1)$ 被送到 $(1,0)$，沿竖直方向的正交投影却会把它送到原点。见 `prop.idempotent-splitting` 和 `prop.orthogonal-projection-criterion`。

引用：`def.idempotent`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
