# Euclid 整环　`def.euclidean-domain`
Euclid 整环：带余除法成立
layer 9 · 定义 · 整环与分解 · 抽象代数
[在星图里打开](../#n=def.euclidean-domain)　·　[节点索引](../index.md)

相关性质与结果 · [Eisenstein 整数环是 Euclid 整环](./prop.eisenstein-integers-euclidean.md)

整环 $A$ 叫 **Euclid 整环**，若存在函数 $N : A \setminus \{0\} \to \mathbb{N}$（**Euclid 函数**），使对任意 $a \in A$、$b \ne 0$，存在 $q, r \in A$ 满足

$$a = q b + r, \qquad r = 0 \ \vee \ N(r) < N(b) .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.euclidean-domain.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.euclidean-domain.3.md)

refs: Borevich–Shafarevich, Number Theory, Ch. 1；Atiyah–Macdonald, Ch. 1；Dartmouth Abstract Algebra Refresher, Definition 3.4.1（仅要求余数递降条件的 Euclid 范数约定）, https://math.dartmouth.edu/~trs/PreTeXtProjects/css-playground/section-14.html

> 说明见 `notes/def.euclidean-domain.md`

引用：`def.euclidean-domain`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
