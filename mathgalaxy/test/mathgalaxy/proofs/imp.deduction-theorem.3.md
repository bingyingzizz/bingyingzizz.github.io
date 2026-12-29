# 把推导的每一行改写成以 $\sigma$ 为假设的蕴含式
`imp.deduction-theorem` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 → `thm.deduction-theorem` 演绎定理

**反证。** 若 $\Gamma\cup\{\sigma\}$ 推出 $\chi$ 和 $\neg\chi$，则 $\Gamma$ 推出 $\sigma\to\chi$ 和 $\sigma\to\neg\chi$，由命题重言式得到 $\neg\sigma$。反过来，若 $\Gamma\vdash\neg\sigma$，则 $\Gamma\cup\{\sigma\}$ 同时推出 $\sigma$ 和 $\neg\sigma$。把 $\sigma$ 换成 $\neg\sigma$，再用重言式 $\neg\neg\sigma\to\sigma$ 和 $\sigma\to\neg\neg\sigma$，得到最后一条。∎
