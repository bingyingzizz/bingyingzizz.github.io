# imp.baer-noetherian · implication · draft translation

thm.baer-criterion + prop.noetherian-module-equivalences ⇒ cor.baer-noetherian

Left ideals are submodules of the regular left module and hence finitely generated

If $I$ is injective, `thm.baer-criterion` gives the required $x$ for every left ideal, and hence for every finitely generated left ideal.

Conversely, suppose the condition holds for each finitely generated left ideal. The left ideals of $R$ are exactly the submodules of $R$ as a left module over itself. This is a Noetherian module, and by `prop.noetherian-module-equivalences` every submodule is finitely generated. Thus the hypothesis already covers all left ideals, and $I$ is injective by `thm.baer-criterion`. ∎

[Chinese original](./imp.baer-noetherian.md)
