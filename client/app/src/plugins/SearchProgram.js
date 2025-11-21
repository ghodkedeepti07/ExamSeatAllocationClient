export const SearchProgram = {

    getSearchData () {
      return [
        {
          programName: '(Bcom2019) B.Com.(with Credits) - Regular - under CBCS Pattern - T.Y. B.Com Sem-V'
        },
        {
          programName: '(Bcom2019) B.Com.(with Credits) - Regular - under CBCS Pattern - T.Y. B.Com Sem-VI'
        },
        {
          programName: '(Bcom2019) B.Com.(with Credits) - Regular - under CBCS Pattern - T.Y. B.Com Sem-VII'
        },
        {
          programName: '(Bcom2019) B.Com.(with Credits) - Regular - under CBCS Pattern - T.Y. B.Com Sem-VIII'
        },
        {
          programName: '(Bcom2019) B.Com.(with Credits) - Regular - under CBCS [June-2019] Pattern - F.Y. B.Com Sem-II'
        }
      ]
    },
    getSearch () {
      return Promise.resolve(this.getSearchData())
    }
  }
  