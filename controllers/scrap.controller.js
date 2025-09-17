const axios = require("axios");
const Cheerio = require("cheerio");

const scrap = async (req, res) => {
  try {
    const url = req.query.url;
    const { data } = await axios.get(url);
    const data1 = Cheerio.load(data);
    let text, link;

    // Example: get all links
    // $("a").each((i, el) => {
    //   text = $(el).text().trim();
    //   link = $(el).attr("href");
    // });

    return res.status(201).json({ data });
  } catch (error) {
    console.error(error);
    return res.status(500).send("error", error);
  }
};

module.exports = { scrap };
