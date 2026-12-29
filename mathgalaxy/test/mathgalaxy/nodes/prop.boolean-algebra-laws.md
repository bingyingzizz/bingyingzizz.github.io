# 布尔代数的补元与 De Morgan 律　`prop.boolean-algebra-laws`
布尔代数中补元唯一，且满足 De Morgan 律
layer 7 · 命题 · Stone 与 Stonean · 拓扑学+抽象代数
[在星图里打开](../#n=prop.boolean-algebra-laws)　·　[节点索引](../index.md)

所属主题 · [布尔代数](./def.boolean-algebra.md)

设 $B$ 是布尔代数，$a,b,c\in B$。

1. 对偶分配律 $a\vee(b\wedge c)=(a\vee b)\wedge(a\vee c)$ 成立。
2. 每个元素的补元唯一，所以 $\neg(\neg a)=a$。
3. $\neg(a\vee b)=(\neg a)\wedge(\neg b)$，$\neg(a\wedge b)=(\neg a)\vee(\neg b)$。
4. $a\wedge b=0$ 当且仅当 $a\le\neg b$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.boolean-algebra-laws.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.boolean-algebra-laws.3.md)

refs: S. Burris and H. P. Sankappanavar, A Course in Universal Algebra, Ch. IV, Lemma 1.2, p. 117

引用：`prop.boolean-algebra-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
