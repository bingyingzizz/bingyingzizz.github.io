# 主理想整环　`def.pid`
主理想整环（PID）：每个理想都由一个元素生成
layer 10 · 定义 · 整环与分解 · 抽象代数
[在星图里打开](../#n=def.pid)　·　[节点索引](../index.md)

相关性质与结果 · [PID 的非零素理想是极大理想](./prop.pid-prime-maximal.md) · [PID 的 Bézout 与主理想升链刻画](./prop.pid-iff-bezout-accp.md)

整环 $A$ 叫**主理想整环**（PID），若每个理想都是主理想：对任意理想 $I$ 存在 $a$ 使 $I = (a) = aA$。

## 为什么成立（入边，证明在 proofs/）
- [`def.int-domain`](../nodes/def.int-domain.md) 整环：用到了定义 整环　[proofs/dep.pid-int-domain.md](../proofs/dep.pid-int-domain.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.pid.3.md)

refs: The Stacks Project, Commutative Algebra, §10.120, Definition 10.120.12 (Tag 034U)

- …另有入边，续页见 [第 2 页](./def.pid.2.md)

## 说明
整数环和域上的一元多项式环都是主理想整环。主理想整环的两项性质在 `thm.pid-is-ufd` 的证明中分别保证分解存在和唯一。

引用：`def.pid`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
